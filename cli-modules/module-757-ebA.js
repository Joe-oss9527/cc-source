var ebA = E((obA) => {
    Object.defineProperty(obA, "__esModule", {
        value: !0
    });
    obA.scheduleReadableStreamLike = void 0;
    var rdQ = VB0(),
        odQ = B$1();

    function tdQ(A, B) {
        return rdQ.scheduleAsyncIterable(odQ.readableStreamLikeToAsyncGenerator(A), B)
    }
    obA.scheduleReadableStreamLike = tdQ
});