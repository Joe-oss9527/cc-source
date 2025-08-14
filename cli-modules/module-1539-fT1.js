var fT1 = E((Hl2) => {
    Object.defineProperty(Hl2, "__esModule", {
        value: !0
    });
    Hl2.OTLPExporterError = void 0;
    class Cl2 extends Error {
        code;
        name = "OTLPExporterError";
        data;
        constructor(A, B, Q) {
            super(A);
            this.data = Q, this.code = B
        }
    }
    Hl2.OTLPExporterError = Cl2
});