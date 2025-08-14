var eIB = E((oIB) => {
    Object.defineProperty(oIB, "__esModule", {
        value: !0
    });
    oIB.isEmptyData = void 0;

    function zg6(A) {
        if (typeof A === "string") return A.length === 0;
        return A.byteLength === 0
    }
    oIB.isEmptyData = zg6
});