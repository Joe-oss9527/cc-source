var Ug2 = E((zg2) => {
    Object.defineProperty(zg2, "__esModule", {
        value: !0
    });
    zg2.getRPCMetadata = zg2.deleteRPCMetadata = zg2.setRPCMetadata = zg2.RPCType = void 0;
    var ZZ6 = JQ(),
        MY0 = ZZ6.createContextKey("OpenTelemetry SDK Context Key RPC_METADATA"),
        DZ6;
    (function(A) {
        A.HTTP = "http"
    })(DZ6 = zg2.RPCType || (zg2.RPCType = {}));

    function GZ6(A, B) {
        return A.setValue(MY0, B)
    }
    zg2.setRPCMetadata = GZ6;

    function FZ6(A) {
        return A.deleteValue(MY0)
    }
    zg2.deleteRPCMetadata = FZ6;

    function IZ6(A) {
        return A.getValue(MY0)
    }
    zg2.getRPCMetadata = IZ6
});