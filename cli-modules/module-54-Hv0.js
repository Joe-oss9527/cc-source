var Hv0 = E((Cv0) => {
    Object.defineProperty(Cv0, "__esModule", {
        value: !0
    });
    var KQ9 = od1(),
        CQ9 = id1();

    function HQ9(A, B, Q) {
        let Z = [{
            type: "client_report"
        }, {
            timestamp: Q || CQ9.dateTimestampInSeconds(),
            discarded_events: A
        }];
        return KQ9.createEnvelope(B ? {
            dsn: B
        } : {}, [Z])
    }
    Cv0.createClientReportEnvelope = HQ9
});