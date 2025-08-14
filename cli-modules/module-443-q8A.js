var q8A = E((w8A) => {
    Object.defineProperty(w8A, "__esModule", {
        value: !0
    });
    w8A.default = void 0;
    var Et9 = Ut9(W1("crypto"));

    function Ut9(A) {
        return A && A.__esModule ? A : {
            default: A
        }
    }

    function wt9(A) {
        if (Array.isArray(A)) A = Buffer.from(A);
        else if (typeof A === "string") A = Buffer.from(A, "utf8");
        return Et9.default.createHash("md5").update(A).digest()
    }
    var $t9 = wt9;
    w8A.default = $t9
});