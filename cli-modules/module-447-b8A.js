var b8A = E((x8A) => {
    Object.defineProperty(x8A, "__esModule", {
        value: !0
    });
    x8A.default = void 0;
    var kt9 = _t9(W1("crypto"));

    function _t9(A) {
        return A && A.__esModule ? A : {
            default: A
        }
    }

    function xt9(A) {
        if (Array.isArray(A)) A = Buffer.from(A);
        else if (typeof A === "string") A = Buffer.from(A, "utf8");
        return kt9.default.createHash("sha1").update(A).digest()
    }
    var vt9 = xt9;
    x8A.default = vt9
});