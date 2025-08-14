var GgA = E((ZgA) => {
    Object.defineProperty(ZgA, "__esModule", {
        value: !0
    });
    ZgA.partition = void 0;
    var IiQ = OB0(),
        BgA = HT(),
        QgA = W4();

    function YiQ(A, B, Q) {
        return [BgA.filter(B, Q)(QgA.innerFrom(A)), BgA.filter(IiQ.not(B, Q))(QgA.innerFrom(A))]
    }
    ZgA.partition = YiQ
});