var DM = E((Fa2) => {
    Object.defineProperty(Fa2, "__esModule", {
        value: !0
    });
    Fa2.registerResolver = IX6;
    Fa2.registerDefaultScheme = YX6;
    Fa2.createResolver = WX6;
    Fa2.getDefaultAuthority = JX6;
    Fa2.mapUriDefaultScheme = XX6;
    var DJ0 = uV(),
        Ut = {},
        ZJ0 = null;

    function IX6(A, B) {
        Ut[A] = B
    }

    function YX6(A) {
        ZJ0 = A
    }

    function WX6(A, B, Q) {
        if (A.scheme !== void 0 && A.scheme in Ut) return new Ut[A.scheme](A, B, Q);
        else throw new Error(`No resolver could be created for target ${DJ0.uriToString(A)}`)
    }

    function JX6(A) {
        if (A.scheme !== void 0 && A.scheme in Ut) return Ut[A.scheme].getDefaultAuthority(A);
        else throw new Error(`Invalid target ${DJ0.uriToString(A)}`)
    }

    function XX6(A) {
        if (A.scheme === void 0 || !(A.scheme in Ut))
            if (ZJ0 !== null) return {
                scheme: ZJ0,
                authority: void 0,
                path: DJ0.uriToString(A)
            };
            else return null;
        return A
    }
});