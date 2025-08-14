var BvA = E((AvA) => {
    Object.defineProperty(AvA, "__esModule", {
        value: !0
    });
    AvA.performanceTimestampProvider = void 0;
    AvA.performanceTimestampProvider = {
        now: function() {
            return (AvA.performanceTimestampProvider.delegate || performance).now()
        },
        delegate: void 0
    }
});