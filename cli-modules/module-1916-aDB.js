var aDB = E((iDB) => {
    Object.defineProperty(iDB, "__esModule", {
        value: !0
    });
    iDB.toUtf8 = iDB.fromUtf8 = void 0;

    function xv6(A) {
        return new TextEncoder().encode(A)
    }
    iDB.fromUtf8 = xv6;

    function vv6(A) {
        return new TextDecoder("utf-8").decode(A)
    }
    iDB.toUtf8 = vv6
});