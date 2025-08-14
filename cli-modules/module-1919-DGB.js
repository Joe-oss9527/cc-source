var DGB = E((QGB) => {
    Object.defineProperty(QGB, "__esModule", {
        value: !0
    });
    QGB.isEmptyData = void 0;

    function cv6(A) {
        if (typeof A === "string") return A.length === 0;
        return A.byteLength === 0
    }
    QGB.isEmptyData = cv6
});