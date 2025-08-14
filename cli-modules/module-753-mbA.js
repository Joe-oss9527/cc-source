var mbA = E((gbA) => {
    Object.defineProperty(gbA, "__esModule", {
        value: !0
    });
    gbA.schedulePromise = void 0;
    var hdQ = W4(),
        gdQ = xa(),
        udQ = va();

    function mdQ(A, B) {
        return hdQ.innerFrom(A).pipe(udQ.subscribeOn(B), gdQ.observeOn(B))
    }
    gbA.schedulePromise = mdQ
});