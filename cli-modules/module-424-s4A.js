var s4A = E((n4A) => {
    Object.defineProperty(n4A, "__esModule", {
        value: !0
    });
    n4A.getSSOTokenFromFile = void 0;
    var fs9 = W1("fs"),
        hs9 = ia1(),
        {
            readFile: gs9
        } = fs9.promises,
        us9 = async (A) => {
            let B = hs9.getSSOTokenFilepath(A),
                Q = await gs9(B, "utf8");
            return JSON.parse(Q)
        };
    n4A.getSSOTokenFromFile = us9
});