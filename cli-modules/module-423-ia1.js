var ia1 = E((p4A) => {
    Object.defineProperty(p4A, "__esModule", {
        value: !0
    });
    p4A.getSSOTokenFilepath = void 0;
    var _s9 = W1("crypto"),
        xs9 = W1("path"),
        vs9 = rp(),
        bs9 = (A) => {
            let Q = _s9.createHash("sha1").update(A).digest("hex");
            return xs9.join(vs9.getHomeDir(), ".aws", "sso", "cache", `${Q}.json`)
        };
    p4A.getSSOTokenFilepath = bs9
});