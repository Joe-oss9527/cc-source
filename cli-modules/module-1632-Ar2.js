var Ar2 = E((Em5, es2) => {
    es2.exports = r31;
    var YC6 = WW0(),
        WC6 = XW0(),
        RJ0 = WC6("fs");

    function r31(A, B, Q) {
        if (typeof B === "function") Q = B, B = {};
        else if (!B) B = {};
        if (!Q) return YC6(r31, this, A, B);
        if (!B.xhr && RJ0 && RJ0.readFile) return RJ0.readFile(A, function Z(D, G) {
            return D && typeof XMLHttpRequest !== "undefined" ? r31.xhr(A, B, Q) : D ? Q(D) : Q(null, B.binary ? G : G.toString("utf8"))
        });
        return r31.xhr(A, B, Q)
    }
    r31.xhr = function A(B, Q, Z) {
        var D = new XMLHttpRequest;
        if (D.onreadystatechange = function G() {
                if (D.readyState !== 4) return;
                if (D.status !== 0 && D.status !== 200) return Z(Error("status " + D.status));
                if (Q.binary) {
                    var F = D.response;
                    if (!F) {
                        F = [];
                        for (var I = 0; I < D.responseText.length; ++I) F.push(D.responseText.charCodeAt(I) & 255)
                    }
                    return Z(null, typeof Uint8Array !== "undefined" ? new Uint8Array(F) : F)
                }
                return Z(null, D.responseText)
            }, Q.binary) {
            if ("overrideMimeType" in D) D.overrideMimeType("text/plain; charset=x-user-defined");
            D.responseType = "arraybuffer"
        }
        D.open("GET", B), D.send()
    }
});