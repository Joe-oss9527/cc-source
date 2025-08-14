var rw1 = E((CvA) => {
    Object.defineProperty(CvA, "__esModule", {
        value: !0
    });
    CvA.dateTimestampProvider = void 0;
    CvA.dateTimestampProvider = {
        now: function() {
            return (CvA.dateTimestampProvider.delegate || Date).now()
        },
        delegate: void 0
    }
});