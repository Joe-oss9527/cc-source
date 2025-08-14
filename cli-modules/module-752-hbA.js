var hbA = E((bbA) => {
    Object.defineProperty(bbA, "__esModule", {
        value: !0
    });
    bbA.scheduleObservable = void 0;
    var xdQ = W4(),
        vdQ = xa(),
        bdQ = va();

    function fdQ(A, B) {
        return xdQ.innerFrom(A).pipe(bdQ.subscribeOn(B), vdQ.observeOn(B))
    }
    bbA.scheduleObservable = fdQ
});