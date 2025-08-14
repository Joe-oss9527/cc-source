var Jz0 = E((oDB) => {
    Object.defineProperty(oDB, "__esModule", {
        value: !0
    });
    oDB.toUtf8 = oDB.fromUtf8 = void 0;
    var sDB = pDB(),
        rDB = aDB(),
        fv6 = (A) => typeof TextEncoder === "function" ? rDB.fromUtf8(A) : sDB.fromUtf8(A);
    oDB.fromUtf8 = fv6;
    var hv6 = (A) => typeof TextDecoder === "function" ? rDB.toUtf8(A) : sDB.toUtf8(A);
    oDB.toUtf8 = hv6
});