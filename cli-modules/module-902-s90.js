var s90 = E((FcA) => {
    Object.defineProperty(FcA, "__esModule", {
        value: !0
    });
    FcA.timestamp = void 0;
    var YeQ = rw1(),
        WeQ = CT();

    function JeQ(A) {
        if (A === void 0) A = YeQ.dateTimestampProvider;
        return WeQ.map(function(B) {
            return {
                value: B,
                timestamp: A.now()
            }
        })
    }
    FcA.timestamp = JeQ
});